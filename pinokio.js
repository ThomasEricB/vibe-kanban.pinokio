module.exports = {
  version: "5.0",
  menu: async (kernel, info) => {
    const installing = info.running("install.js")
    const updating = info.running("update.js")
    const resetting = info.running("reset.js")
    const running = info.running("start.js")
    const installed = info.exists("app/node_modules")

    if (installing) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    }

    if (updating) {
      return [{
        default: true,
        icon: "fa-solid fa-arrows-rotate",
        text: "Updating",
        href: "update.js",
      }]
    }

    if (resetting) {
      return [{
        default: true,
        icon: "fa-solid fa-broom",
        text: "Resetting",
        href: "reset.js",
      }]
    }

    if (!installed) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }]
    }

    if (running) {
      const local = info.local("start.js")
      if (local && local.url) {
        const mobileHref = local.mobile ? `qr.html?raw=true&u=${encodeURIComponent(local.mobile)}` : null
        const menu = [{
          default: true,
          icon: "fa-solid fa-rocket",
          text: "Open Web UI",
          href: local.url,
        }]

        if (mobileHref) {
          menu.push({
            icon: "fa-solid fa-qrcode",
            text: "Open on Mobile",
            href: mobileHref,
          })
        }

        menu.push({
          icon: "fa-solid fa-terminal",
          text: "Terminal",
          href: "start.js",
        }, {
          icon: "fa-solid fa-arrows-rotate",
          text: "Update",
          href: "update.js",
        }, {
          icon: "fa-solid fa-broom",
          text: "Factory Reset",
          href: "reset.js",
        })

        return menu
      }

      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Terminal",
        href: "start.js",
      }, {
        icon: "fa-solid fa-arrows-rotate",
        text: "Update",
        href: "update.js",
      }, {
        icon: "fa-solid fa-broom",
        text: "Factory Reset",
        href: "reset.js",
      }]
    }

    return [{
      default: true,
      icon: "fa-solid fa-power-off",
      text: "Start",
      href: "start.js",
    }, {
      icon: "fa-solid fa-arrows-rotate",
      text: "Update",
      href: "update.js",
    }, {
      icon: "fa-solid fa-plug",
      text: "Reinstall",
      href: "install.js",
    }, {
      icon: "fa-solid fa-broom",
      text: "Factory Reset",
      href: "reset.js",
    }]
  }
}
