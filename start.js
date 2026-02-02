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
          HOST: "0.0.0.0",
          PORT: "{{local.port}}"
        },
        path: "app",
        message: [
          "npm exec -- vibe-kanban"
        ],
        on: [{
          event: "/(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "http://localhost:{{local.port}}",
        mobile: "http://{{kernel.peer.host}}:{{local.port}}"
      }
    }
  ]
}
