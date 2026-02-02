module.exports = {
  run: [
    {
      when: "{{exists('.git')}}",
      method: "shell.run",
      params: {
        message: "git pull"
      }
    },
    {
      when: "{{exists('app/package.json')}}",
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
      when: "{{!exists('app/package.json')}}",
      method: "notify",
      params: {
        html: "App not installed yet. Run Install first."
      }
    }
  ]
}
