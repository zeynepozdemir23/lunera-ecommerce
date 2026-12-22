<template>
  <SiteHeader/>
  <main class="container account-layout">
    <AccountSidebar/>
    <section class="account-content"><slot/></section>
  </main>
  <SiteFooter/>
  <GlobalOverlays/>
</template>
