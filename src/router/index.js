import Vue from 'vue'
import Router from 'vue-router'


Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    { 
      path: '/',
      redirect: '/element'
    },
    {
      path: '/element',
      name: 'ElementView',
      component: () => import('@/views/element/ElementView.vue')
    },
    {
      path: '/topic',
      name: 'TopicManagement',
      component: () => import('@/views/element/TopicManagement.vue')
    }
  ]
})
