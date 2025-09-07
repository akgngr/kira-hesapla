
{ pkgs, ... }: {
  # Belirtilen kanaldan paketleri yükler.
  channel = "stable-24.05";
  
  # Geliştirme ortamında kullanılacak paketlerin listesi.
  packages = [
    pkgs.nodejs_20  # Nuxt.js için Node.js 20'yi ekliyoruz.
  ];
  
  # Ortam değişkenlerini tanımlar.
  env = {};

  idx = {
    # VS Code eklentilerini belirtir.
    extensions = [
      "dbaeumer.vscode-eslint"  # Kod kalitesi için ESLint eklentisi.
      "google.gemini-cli-vscode-ide-companion" # Gemini AI yardımcısı.
    ];
    
    # Geliştirme sunucusu için bir web önizlemesi yapılandırır.
    previews = {
      enable = true;
      previews = {
        web = {
          # 'npm run dev' komutunu çalıştırır ve IDX tarafından atanan portu kullanır.
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
    
    # Çalışma alanı yaşam döngüsü kancaları.
    workspace = {
      # Çalışma alanı ilk oluşturulduğunda çalışır.
      onCreate = {
        # npm bağımlılıklarını kurar.
        npm-install = "npm install";
      };
      # Çalışma alanı yeniden başlatıldığında çalışır.
      onStart = {
        # Geliştirme sunucusunu başlatır.
        dev-server = "npm run dev";
      };
    };
  };
}
