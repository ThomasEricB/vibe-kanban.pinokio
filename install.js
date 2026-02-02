module.exports = {
  run: [
    {
      when: "{{platform === 'win32' && !exists('app')}}",
      method: "shell.run",
      params: {
        message: [
          "mkdir app"
        ]
      }
    },
    {
      when: "{{platform !== 'win32' && !exists('app')}}",
      method: "shell.run",
      params: {
        message: [
          "mkdir -p app"
        ]
      }
    },
    {
      when: "{{!exists('app/package.json')}}",
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "npm init -y"
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        env: {
          NODE_ENV: "production"
        },
        message: [
          "npm install vibe-kanban@latest --no-audit --no-fund --omit=dev"
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "Click the 'start' tab to launch Vibe Kanban."
      }
    }
  ]
}
