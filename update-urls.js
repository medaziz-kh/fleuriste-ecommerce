// Script pour mettre à jour automatiquement les URLs
// Utilisation: node update-urls.js "https://votre-url.vercel.app"

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const newUrl = process.argv[2];

if (!newUrl) {
  console.error('❌ Erreur: Vous devez fournir une URL');
  console.log('Usage: node update-urls.js "https://votre-url.vercel.app"');
  process.exit(1);
}

if (!newUrl.startsWith('https://')) {
  console.error('❌ Erreur: L\'URL doit commencer par https://');
  process.exit(1);
}

const oldUrl = 'https://votre-site.com';

console.log(`🔄 Mise à jour des URLs...`);
console.log(`   Ancienne URL: ${oldUrl}`);
console.log(`   Nouvelle URL: ${newUrl}\n`);

// Fonction pour remplacer dans un fichier
function updateFile(filePath, description) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const count = (content.match(new RegExp(oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    
    if (count > 0) {
      content = content.replace(new RegExp(oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newUrl);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ ${description}: ${count} occurrence(s) remplacée(s)`);
      return true;
    } else {
      console.log(`⏭️  ${description}: Aucune occurrence trouvée`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Erreur lors de la mise à jour de ${description}:`, error.message);
    return false;
  }
}

// Mettre à jour les fichiers
let updated = 0;

if (updateFile(path.join(__dirname, 'index.html'), 'index.html')) updated++;
if (updateFile(path.join(__dirname, 'public', 'sitemap.xml'), 'public/sitemap.xml')) updated++;
if (updateFile(path.join(__dirname, 'public', 'robots.txt'), 'public/robots.txt')) updated++;

console.log(`\n✨ Terminé! ${updated} fichier(s) mis à jour.`);
console.log(`\n📝 Prochaines étapes:`);
console.log(`   1. Vérifiez les fichiers modifiés`);
console.log(`   2. Commitez les changements: git add . && git commit -m "Update URLs"`);
console.log(`   3. Poussez sur GitHub: git push`);
console.log(`   4. Vercel redéploiera automatiquement votre site`);

