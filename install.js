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
      method: "fs.write",
      params: {
        path: "app/package.json",
        text: "{\n  \"name\": \"vibe-kanban.pinokio\",\n  \"version\": \"1.0.0\",\n  \"private\": true\n}\n"
      }
    },
    {
      when: "{{exists('app/package.json')}}",
      method: "json.set",
      params: {
        "app/package.json": {
          "name": "vibe-kanban.pinokio",
          "private": true
        }
      }
    },
    {
      when: "{{exists('app/package.json')}}",
      method: "json.rm",
      params: {
        "app/package.json": ["scripts.test"]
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
