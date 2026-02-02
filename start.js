module.exports = {
  daemon: true,
  run: [
    {
      method: "local.set",
      params: {
        port: "{{port}}"
      }
    },
    {
      method: "shell.run",
      params: {
        env: {
          HOST: "127.0.0.1",
          PORT: "{{local.port}}"
        },
        path: "app",
        message: [
          "npm exec -- vibe-kanban"
        ],
        on: [{
          event: "/(http:\\/\\/[^\s]+{{local.port}})/m",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    }
  ]
}
