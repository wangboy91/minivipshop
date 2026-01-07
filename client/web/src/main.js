import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import Vant from 'vant';
import 'vant/lib/index.css';
import './assets/styles/main.css'; // Will copy this later

const i18n = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: { message: { hello: 'hello world' } },
    zh: { message: { hello: '你好，世界' } }
  }
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(i18n);
app.use(Vant);
app.mount('#app');
