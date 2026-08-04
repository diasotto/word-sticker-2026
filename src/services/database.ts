import { CapacitorSQLite, SQLiteDBConnection } from '@capacitor-community/sqlite'
import { stickers as stickerSeed } from '@/data/stickers'

export interface UserRecord {
  id: number
  name: string
  email: string
}

export interface StickerRecord {
  id: number
  player: string
  country: string
  image: string
  rarity: string
  collected: boolean
}

export interface AchievementRecord {
  id: number
  code: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt: string | null
}

export interface StatisticsRecord {
  totalCollected: number
  totalStickers: number
  completionPercent: number
  commonCollected: number
  rareCollected: number
  brilliantCollected: number
}

const dbName = 'appdata'
let db: SQLiteDBConnection | null = null
let initPromise: Promise<void> | null = null

async function ensureDb() {
  if (db) {
    return db
  }

  await initDatabase()

  if (!db) {
    throw new Error('Banco não inicializado')
  }

  return db
}

export async function initDatabase() {
  if (initPromise) {
    return initPromise
  }

  initPromise = (async () => {
    try {
      const sqlite = CapacitorSQLite as typeof CapacitorSQLite
      await sqlite.createConnection({ database: dbName, version: 1 })
      const connection = new SQLiteDBConnection(dbName, false, sqlite as any)
      db = connection

      await db.open()
      await db.execute(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL
        );
      `)

      await db.execute(`
        CREATE TABLE IF NOT EXISTS stickers_catalog (
          id INTEGER PRIMARY KEY,
          player TEXT NOT NULL,
          country TEXT NOT NULL,
          image TEXT NOT NULL,
          rarity TEXT NOT NULL
        );
      `)

      await db.execute(`
        CREATE TABLE IF NOT EXISTS user_stickers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          sticker_id INTEGER NOT NULL,
          collected INTEGER NOT NULL DEFAULT 0,
          UNIQUE(user_id, sticker_id)
        );
      `)

      await db.execute(`
        CREATE TABLE IF NOT EXISTS achievements (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          code TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          icon TEXT NOT NULL,
          target_type TEXT NOT NULL,
          target_value INTEGER NOT NULL
        );
      `)

      await db.execute(`
        CREATE TABLE IF NOT EXISTS user_achievements (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          achievement_id INTEGER NOT NULL,
          unlocked INTEGER NOT NULL DEFAULT 0,
          unlocked_at TEXT,
          UNIQUE(user_id, achievement_id)
        );
      `)

      await seedStickerCatalog()
      await seedAchievements()
    } catch (error) {
      console.error('Erro ao inicializar o DB:', error)
      throw error
    }
  })()

  return initPromise
}

async function seedStickerCatalog() {
  const connection = await ensureDb()
  const result = await connection.query('SELECT COUNT(*) as count FROM stickers_catalog;')
  const count = Number(result.values?.[0]?.count || 0)

  if (count > 0) {
    return
  }

  for (const sticker of stickerSeed) {
    await connection.run(
      'INSERT INTO stickers_catalog (id, player, country, image, rarity) VALUES (?, ?, ?, ?, ?);',
      [sticker.id, sticker.player, sticker.country, sticker.image, sticker.rarity]
    )
  }
}

async function seedAchievements() {
  const connection = await ensureDb()
  const result = await connection.query('SELECT COUNT(*) as count FROM achievements;')
  const count = Number(result.values?.[0]?.count || 0)

  if (count > 0) {
    return
  }

  const achievements = [
    { code: 'primeira-figurinha', name: 'Primeira Figurinha', description: 'Colete sua primeira figurinha.', icon: '🎴', targetType: 'count', targetValue: 1 },
    { code: 'iniciante', name: 'Iniciante', description: 'Colete 10 figurinhas.', icon: '🌱', targetType: 'count', targetValue: 10 },
    { code: 'colecionador', name: 'Colecionador', description: 'Colete 25 figurinhas.', icon: '🗂️', targetType: 'count', targetValue: 25 },
    { code: 'album-em-construcao', name: 'Álbum em Construção', description: 'Colete 50 figurinhas.', icon: '🏗️', targetType: 'count', targetValue: 50 },
    { code: 'cacador-de-raras', name: 'Caçador de Raras', description: 'Colete 5 figurinhas raras.', icon: '🔍', targetType: 'rare', targetValue: 5 },
    { code: 'especialista-em-raras', name: 'Especialista em Raras', description: 'Colete 15 figurinhas raras.', icon: '💎', targetType: 'rare', targetValue: 15 },
    { code: 'brilho-inicial', name: 'Brilho Inicial', description: 'Colete 3 figurinhas brilhantes.', icon: '✨', targetType: 'brilliant', targetValue: 3 },
    { code: 'mestre-das-brilhantes', name: 'Mestre das Brilhantes', description: 'Colete 10 figurinhas brilhantes.', icon: '🌟', targetType: 'brilliant', targetValue: 10 },
    { code: 'album-quase-completo', name: 'Álbum Quase Completo', description: 'Complete 80% do álbum.', icon: '📈', targetType: 'completion', targetValue: 80 },
    { code: 'campeao-da-copa', name: 'Campeão da Copa', description: 'Complete 100% do álbum.', icon: '🏆', targetType: 'completion', targetValue: 100 }
  ]

  for (const achievement of achievements) {
    await connection.run(
      'INSERT INTO achievements (code, name, description, icon, target_type, target_value) VALUES (?, ?, ?, ?, ?, ?);',
      [achievement.code, achievement.name, achievement.description, achievement.icon, achievement.targetType, achievement.targetValue]
    )
  }
}

export async function registerUser(name: string, email: string, password: string) {
  const connection = await ensureDb()
  const normalizedEmail = email.trim().toLowerCase()

  const existing = await connection.query('SELECT id FROM users WHERE email = ? LIMIT 1;', [normalizedEmail])
  if (existing.values && existing.values.length > 0) {
    return null
  }

  const result = await connection.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?);', [name.trim(), normalizedEmail, password])
  const userId = Number((result as { lastId?: number }).lastId || 0)

  return {
    id: userId,
    name: name.trim(),
    email: normalizedEmail
  } as UserRecord
}

export async function loginUser(email: string, password: string) {
  const connection = await ensureDb()
  const normalizedEmail = email.trim().toLowerCase()
  const result = await connection.query('SELECT id, name, email FROM users WHERE email = ? AND password = ? LIMIT 1;', [normalizedEmail, password])
  const row = result.values?.[0] as { id?: number; name?: string; email?: string } | undefined

  if (!row?.id) {
    return null
  }

  return {
    id: Number(row.id),
    name: String(row.name || ''),
    email: String(row.email || '')
  } as UserRecord
}

export async function getStickersForUser(userId: number, options: { search?: string; filter?: 'all' | 'collected' | 'pending' } = {}) {
  const connection = await ensureDb()
  const searchTerm = (options.search || '').trim().toLowerCase()
  const clauses: string[] = []
  const params: Array<string | number> = [userId]

  if (searchTerm) {
    clauses.push('(LOWER(sc.player) LIKE ? OR LOWER(sc.country) LIKE ?)')
    params.push(`%${searchTerm}%`, `%${searchTerm}%`)
  }

  if (options.filter === 'collected') {
    clauses.push('COALESCE(us.collected, 0) = 1')
  } else if (options.filter === 'pending') {
    clauses.push('COALESCE(us.collected, 0) = 0')
  }

  const whereClause = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : ''

  const query = `
    SELECT
      sc.id,
      sc.player,
      sc.country,
      sc.image,
      sc.rarity,
      COALESCE(us.collected, 0) as collected
    FROM stickers_catalog sc
    LEFT JOIN user_stickers us ON us.user_id = ? AND us.sticker_id = sc.id
    ${whereClause}
    ORDER BY sc.id;
  `

  const result = await connection.query(query, params)
  const values = (result.values || []) as Array<{ id?: number; player?: string; country?: string; image?: string; rarity?: string; collected?: number }>

  return values.map((item) => ({
    id: Number(item.id || 0),
    player: String(item.player || ''),
    country: String(item.country || ''),
    image: String(item.image || ''),
    rarity: String(item.rarity || 'Comum'),
    collected: Number(item.collected || 0) === 1
  })) as StickerRecord[]
}

export async function toggleStickerCollection(userId: number, stickerId: number) {
  const connection = await ensureDb()
  const current = await connection.query('SELECT id, collected FROM user_stickers WHERE user_id = ? AND sticker_id = ? LIMIT 1;', [userId, stickerId])
  const row = current.values?.[0] as { id?: number; collected?: number } | undefined

  if (row?.id) {
    const nextValue = Number(row.collected || 0) === 1 ? 0 : 1
    await connection.run('UPDATE user_stickers SET collected = ? WHERE id = ?;', [nextValue, row.id])
    await recalculateAchievements(userId)
    return nextValue === 1
  }

  await connection.run('INSERT INTO user_stickers (user_id, sticker_id, collected) VALUES (?, ?, 1);', [userId, stickerId])
  await recalculateAchievements(userId)
  return true
}

export async function getCollectedCount(userId: number) {
  const connection = await ensureDb()
  const result = await connection.query('SELECT COUNT(*) as count FROM user_stickers WHERE user_id = ? AND collected = 1;', [userId])
  return Number(result.values?.[0]?.count || 0)
}

export async function getStatistics(userId: number) {
  const connection = await ensureDb()
  const result = await connection.query(`
    SELECT
      COUNT(CASE WHEN COALESCE(us.collected, 0) = 1 THEN 1 END) as total_collected,
      COUNT(*) as total_stickers,
      SUM(CASE WHEN sc.rarity = 'Comum' AND COALESCE(us.collected, 0) = 1 THEN 1 ELSE 0 END) as common_collected,
      SUM(CASE WHEN sc.rarity = 'Rara' AND COALESCE(us.collected, 0) = 1 THEN 1 ELSE 0 END) as rare_collected,
      SUM(CASE WHEN sc.rarity = 'Brilhante' AND COALESCE(us.collected, 0) = 1 THEN 1 ELSE 0 END) as brilliant_collected
    FROM stickers_catalog sc
    LEFT JOIN user_stickers us ON us.user_id = ? AND us.sticker_id = sc.id;
  `, [userId])

  const row = result.values?.[0] as { total_collected?: number; total_stickers?: number; common_collected?: number; rare_collected?: number; brilliant_collected?: number } | undefined
  const totalStickers = Number(row?.total_stickers || 0)
  const totalCollected = Number(row?.total_collected || 0)
  const completionPercent = totalStickers > 0 ? Math.round((totalCollected / totalStickers) * 100) : 0

  return {
    totalCollected,
    totalStickers,
    completionPercent,
    commonCollected: Number(row?.common_collected || 0),
    rareCollected: Number(row?.rare_collected || 0),
    brilliantCollected: Number(row?.brilliant_collected || 0)
  } as StatisticsRecord
}

export async function getAchievementsForUser(userId: number) {
  const connection = await ensureDb()
  const result = await connection.query(`
    SELECT
      a.id,
      a.code,
      a.name,
      a.description,
      a.icon,
      COALESCE(ua.unlocked, 0) as unlocked,
      ua.unlocked_at as unlockedAt
    FROM achievements a
    LEFT JOIN user_achievements ua ON ua.user_id = ? AND ua.achievement_id = a.id
    ORDER BY a.id;
  `, [userId])

  return (result.values || []).map((row: any) => ({
    id: Number(row.id),
    code: String(row.code || ''),
    name: String(row.name || ''),
    description: String(row.description || ''),
    icon: String(row.icon || ''),
    unlocked: Number(row.unlocked || 0) === 1,
    unlockedAt: row.unlockedAt ? String(row.unlockedAt) : null
  })) as AchievementRecord[]
}

async function recalculateAchievements(userId: number) {
  const stats = await getStatistics(userId)
  const connection = await ensureDb()
  const achievements = await connection.query('SELECT id, code, target_value FROM achievements;')

  for (const row of achievements.values || []) {
    const achievement = row as { id?: number; code?: string; target_value?: number }
    const achievementId = Number(achievement.id || 0)
    const code = String(achievement.code || '')
    const targetValue = Number(achievement.target_value || 0)

    let unlocked = false

    switch (code) {
      case 'primeira-figurinha':
        unlocked = stats.totalCollected >= 1
        break
      case 'iniciante':
        unlocked = stats.totalCollected >= targetValue
        break
      case 'colecionador':
        unlocked = stats.totalCollected >= targetValue
        break
      case 'album-em-construcao':
        unlocked = stats.totalCollected >= targetValue
        break
      case 'cacador-de-raras':
        unlocked = stats.rareCollected >= targetValue
        break
      case 'especialista-em-raras':
        unlocked = stats.rareCollected >= targetValue
        break
      case 'brilho-inicial':
        unlocked = stats.brilliantCollected >= targetValue
        break
      case 'mestre-das-brilhantes':
        unlocked = stats.brilliantCollected >= targetValue
        break
      case 'album-quase-completo':
        unlocked = stats.completionPercent >= targetValue
        break
      case 'campeao-da-copa':
        unlocked = stats.completionPercent >= targetValue
        break
      default:
        unlocked = false
    }

    const existing = await connection.query('SELECT id FROM user_achievements WHERE user_id = ? AND achievement_id = ? LIMIT 1;', [userId, achievementId])
    const existingRow = existing.values?.[0] as { id?: number } | undefined
    const now = new Date().toISOString()

    if (unlocked) {
      if (existingRow?.id) {
        await connection.run('UPDATE user_achievements SET unlocked = 1, unlocked_at = ? WHERE id = ?;', [now, existingRow.id])
      } else {
        await connection.run('INSERT INTO user_achievements (user_id, achievement_id, unlocked, unlocked_at) VALUES (?, ?, 1, ?);', [userId, achievementId, now])
      }
    } else if (existingRow?.id) {
      await connection.run('UPDATE user_achievements SET unlocked = 0, unlocked_at = NULL WHERE id = ?;', [existingRow.id])
    }
  }
}
