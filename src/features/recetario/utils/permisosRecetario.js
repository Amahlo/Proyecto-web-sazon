import { normalizarTexto } from '@/features/recetario/utils/stringNormalizer'

const ROLES_ADMINISTRADOR = new Set([
  'admin',
  'administrador',
  'administrator',
  'role_admin',
  'superadmin',
])

const ROLES_USUARIO_BASICO = new Set([
  'usuario',
  'user',
  'cliente',
  'role_user',
  'miembro',
  'invitado',
])

function extraerRolesNormalizados(user) {
  if (!user || typeof user !== 'object') return []

  const roles = [
    user.role,
    user.rol,
    user.tipoUsuario,
    user.perfil,
    ...(Array.isArray(user.roles) ? user.roles : []),
  ]

  return roles
    .map((rol) => {
      const valor =
        typeof rol === 'object' && rol !== null
          ? (rol.nombre ?? rol.name ?? rol.codigo ?? rol.authority ?? '')
          : rol
      return normalizarTexto(valor ?? '')
    })
    .filter(Boolean)
}

/**
 * Determina si el usuario autenticado posee rol de administrador.
 * Soporta distintas estructuras de rol provenientes del backend o del login demo.
 *
 * @param {Record<string, unknown> | null | undefined} user
 * @returns {boolean}
 */
export function esAdministrador(user) {
  if (!user || typeof user !== 'object') return false
  if (user.isAdmin === true || user.esAdmin === true) return true

  return extraerRolesNormalizados(user).some((rol) =>
    ROLES_ADMINISTRADOR.has(rol),
  )
}

/**
 * Determina si la sesión actual puede editar recetas desde la vista detallada.
 * - Visitantes sin sesión: no pueden editar (solo ven Modo cocina).
 * - Administradores: pueden editar.
 * - Usuarios con rol básico explícito (usuario/user/cliente/role_user): no pueden editar.
 * - Sesión demo de LoginPage (demo-token con rol viewer): habilitada para probar edición
 *   mientras el módulo de autenticación incorpora selector de roles.
 *
 * @param {Record<string, unknown> | null | undefined} user
 * @param {{ isAuthenticated?: boolean, token?: string | null }} [sesion]
 * @returns {boolean}
 */
export function puedeEditarReceta(
  user,
  { isAuthenticated = false, token = null } = {},
) {
  if (!isAuthenticated) return false
  if (esAdministrador(user)) return true

  const roles = extraerRolesNormalizados(user)
  if (roles.some((rol) => ROLES_USUARIO_BASICO.has(rol))) return false

  return token === 'demo-token'
}
