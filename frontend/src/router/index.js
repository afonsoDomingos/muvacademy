import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Lazy load views
const Home = () => import('@/views/Home.vue')
const About = () => import('@/views/About.vue')
const Services = () => import('@/views/Services.vue')
const Courses = () => import('@/views/Courses.vue')
const CourseDetail = () => import('@/views/CourseDetail.vue')
const Login = () => import('@/views/auth/Login.vue')
const Register = () => import('@/views/auth/Register.vue')
const Dashboard = () => import('@/views/Dashboard.vue')
const Enrollment = () => import('@/views/Enrollment.vue')
const Profile = () => import('@/views/Profile.vue')
const LessonPlayer = () => import('@/views/LessonPlayer.vue')
const Portfolio = () => import('@/views/Portfolio.vue')
const Shop = () => import('@/views/Shop.vue')
const MuvUnitDetail = () => import('@/views/MuvUnitDetail.vue')

// Admin views
const AdminLayout = () => import('@/views/admin/AdminLayout.vue')
const AdminDashboard = () => import('@/views/admin/AdminDashboard.vue')
const AdminCourses = () => import('@/views/admin/AdminCourses.vue')
const AdminCourseEdit = () => import('@/views/admin/AdminCourseEdit.vue')
const AdminEnrollments = () => import('@/views/admin/AdminEnrollments.vue')
const AdminUsers = () => import('@/views/admin/AdminUsers.vue')
const AdminContent = () => import('@/views/admin/AdminContent.vue')
const AdminServiceRequests = () => import('@/views/admin/AdminServiceRequests.vue')

// Management views
const ManagementLayout = () => import('@/views/management/ManagementLayout.vue')
const ManagementDashboard = () => import('@/views/management/ManagementDashboard.vue')
const ManagementEmployees = () => import('@/views/management/ManagementEmployees.vue')
const ManagementTasks = () => import('@/views/management/ManagementTasks.vue')
const ManagementFinances = () => import('@/views/management/ManagementFinances.vue')
const ManagementTenders = () => import('@/views/management/ManagementTenders.vue')

const routes = [
    { path: '/', name: 'home', component: Home, meta: { title: 'MUV Academy - Início' } },
    { path: '/about', name: 'about', component: About, meta: { title: 'Sobre Nós' } },
    { path: '/grupo/:slug', name: 'muv-unit-detail', component: MuvUnitDetail, meta: { title: 'MUV GROUP' } },
    { path: '/services', name: 'services', component: Services, meta: { title: 'Serviços' } },
    { path: '/portifolio', name: 'portfolio', component: Portfolio, meta: { title: 'Nosso Portfólio' } },
    { path: '/vendas', name: 'shop', component: Shop, meta: { title: 'Destaques Shop' } },
    { path: '/courses', name: 'courses', component: Courses, meta: { title: 'Cursos' } },
    { path: '/courses/:identifier', name: 'course-detail', component: CourseDetail, meta: { title: 'Detalhes do Curso' } },
    { path: '/login', name: 'login', component: Login, meta: { title: 'Entrar', guest: true } },
    { path: '/register', name: 'register', component: Register, meta: { title: 'Criar Conta', guest: true } },
    { path: '/dashboard', name: 'dashboard', component: Dashboard, meta: { title: 'Dashboard', requiresAuth: true } },
    { path: '/enroll/:courseId', name: 'enrollment', component: Enrollment, meta: { title: 'Inscrição', requiresAuth: true } },
    { path: '/profile', name: 'profile', component: Profile, meta: { title: 'Perfil', requiresAuth: true } },
    { path: '/learn/:courseId/lesson/:lessonId?', name: 'lesson-player', component: LessonPlayer, meta: { title: 'Aula', requiresAuth: true } },

    // Admin routes
    {
        path: '/admin',
        component: AdminLayout,
        meta: { requiresAuth: true, requiresAdmin: true },
        children: [
            { path: '', name: 'admin-dashboard', component: AdminDashboard, meta: { title: 'Admin - Dashboard' } },
            { path: 'courses', name: 'admin-courses', component: AdminCourses, meta: { title: 'Admin - Cursos' } },
            { path: 'courses/new', name: 'admin-course-new', component: AdminCourseEdit, meta: { title: 'Admin - Novo Curso' } },
            { path: 'courses/:id/edit', name: 'admin-course-edit', component: AdminCourseEdit, meta: { title: 'Admin - Editar Curso' } },
            { path: 'enrollments', name: 'admin-enrollments', component: AdminEnrollments, meta: { title: 'Admin - Inscrições' } },
            { path: 'content', name: 'admin-content', component: AdminContent, meta: { title: 'Admin - Conteúdo' } },
            { path: 'requests', name: 'admin-requests', component: AdminServiceRequests, meta: { title: 'Admin - Pedidos' } },
            { path: 'users', name: 'admin-users', component: AdminUsers, meta: { title: 'Admin - Usuários', requiresSuperAdmin: true } }
        ]
    },

    // Management routes
    {
        path: '/management',
        component: ManagementLayout,
        meta: { requiresAuth: true, requiresManagement: true },
        children: [
            { path: '', name: 'management-dashboard', component: ManagementDashboard, meta: { title: 'MUV - Gestão' } },
            { path: 'tasks', name: 'management-tasks', component: ManagementTasks, meta: { title: 'MUV - Tarefas' } },
            { path: 'employees', name: 'management-employees', component: ManagementEmployees, meta: { title: 'MUV - Equipa' } },
            { path: 'finances', name: 'management-finances', component: ManagementFinances, meta: { title: 'MUV - Finanças' } },
            { path: 'tenders', name: 'management-tenders', component: ManagementTenders, meta: { title: 'MUV - Concursos' } }
        ]
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        }
        if (savedPosition) return savedPosition
        return { top: 0 }
    }
})

// Navigation guards
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()

    // Update page title
    document.title = to.meta.title || 'MUV Academy'

    // Check auth requirements
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        return next({ name: 'login', query: { redirect: to.fullPath } })
    }

    // Check admin requirements
    if (to.meta.requiresAdmin && !authStore.isAdmin) {
        return next({ name: 'dashboard' })
    }

    // Check management requirements (only employees, managers, admins)
    if (to.meta.requiresManagement && authStore.user?.role === 'cliente') {
        return next({ name: 'dashboard' })
    }

    // Check superadmin requirements
    if (to.meta.requiresSuperAdmin && !authStore.isSuperAdmin) {
        return next({ name: 'admin-dashboard' })
    }

    // Redirect authenticated users from guest pages
    if (to.meta.guest && authStore.isAuthenticated) {
        return next({ name: 'dashboard' })
    }

    next()
})

export default router
