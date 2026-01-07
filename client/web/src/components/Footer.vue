<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>软件服务</h3>
          <p data-key="footer-desc">專業的軟體服務提供商，為企業提供全面的數位化解決方案。</p>
        </div>
        <div class="footer-section">
          <h4 data-key="quick-links">快速链接</h4>
          <ul>
            <li><router-link to="/" data-key="home">首页</router-link></li>
            <li><router-link to="/category" data-key="categories">产品服务</router-link></li>
            <li><a href="#" data-key="about">關於我們</a></li>
            <li><a href="#" data-key="contact">联系我们</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4 data-key="customer-service">客户服务</h4>
          <ul>
            <li><a href="#" data-key="support">技術支持</a></li>
            <li><a href="#" data-key="documentation">产品文档</a></li>
            <li><a href="#" data-key="tutorials">使用教程</a></li>
            <li><a href="#" data-key="faq">常見問題</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4 data-key="follow-us">关注我们</h4>
          <div class="social-links">
            <a href="#"><i class="fab fa-facebook"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 x968367 Studio Limited <span data-key="all-rights">版權所有</span>.</p>
      </div>
    </div>
  </footer>
</template>
