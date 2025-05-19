import HomeView from '../views/HomeView.vue'
import ProfileView from '../views/ProfileView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue')
  },
  {
    path: '/bug/:id',
    name: 'BugView',
    component: () => import('../views/bugView.vue')
  },
  {
    path: '/testeurs',
    name: 'TesterList',
    component: () => import('../views/TesterListView.vue')
  },
  {
    path: '/createBug',
    name: 'addBug',
    component: () => import('../components/CreateBug.vue')
  },
  {
    path: '/bugList',
    name: 'bugList',
    component: () => import('../views/bugListview.vue')
  }
]

export default routes
