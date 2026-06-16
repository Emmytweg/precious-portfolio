const fs = require('fs');
const path = require('path');

const sectionsDir = path.join(__dirname, 'src/components/sections');
const componentsDir = path.join(__dirname, 'src/components');

function replaceInFileRegex(filePath, replacements) {
    let content = fs.readFileSync(filePath, 'utf8');
    for (const [regex, replace] of replacements) {
        content = content.replace(regex, replace);
    }
    fs.writeFileSync(filePath, content, 'utf8');
}

// HeroSection
replaceInFileRegex(path.join(sectionsDir, 'HeroSection.tsx'), [
    [/bg-gradient-to-br from-\[#674836\] via-\[#674836\]\/90 to-white\/80/g, 'bg-transparent'],
]);

// AboutSection
replaceInFileRegex(path.join(sectionsDir, 'AboutSection.tsx'), [
    [/bg-white/g, 'bg-transparent'],
    [/text-primary/g, 'text-white'],
    [/text-stone-600/g, 'text-white/80'],
    [/text-stone-500/g, 'text-white/60'],
    [/border-stone-100/g, 'border-white/10'],
]);

// ProAssistOverview
replaceInFileRegex(path.join(sectionsDir, 'ProAssistOverview.tsx'), [
    [/bg-stone-50/g, 'bg-transparent'], // section & icon
    [/bg-white/g, 'bg-white/5 backdrop-blur-sm border border-white/10'], // cards
    [/text-primary/g, 'text-white'],
    [/text-stone-600/g, 'text-white/80'],
    [/text-stone-500/g, 'text-white/60'],
    [/border-stone-100/g, 'border-white/10'],
]);

// ServicesSection
replaceInFileRegex(path.join(sectionsDir, 'ServicesSection.tsx'), [
    [/bg-white/g, 'bg-white/5'], // catches cards and section, section becomes bg-white/5 too, wait, let's fix that
    [/className="py-24 bg-white\/5"/g, 'className="py-24 bg-transparent"'],
    [/border-stone-200/g, 'border-white/10'],
    [/hover:border-primary\/30/g, 'hover:border-white/30'],
    [/bg-stone-50/g, 'bg-white/10'],
    [/text-stone-500/g, 'text-white/80'],
    [/text-primary/g, 'text-white'],
    [/text-stone-600/g, 'text-white/80'],
    [/bg-stone-100/g, 'bg-white/10'],
    [/text-stone-800/g, 'text-white'],
]);

// DifferentiatorsSection
replaceInFileRegex(path.join(sectionsDir, 'DifferentiatorsSection.tsx'), [
    [/bg-stone-50/g, 'bg-transparent'],
    [/text-primary/g, 'text-white'],
    [/bg-primary flex items-center justify-center text-white/g, 'bg-white flex items-center justify-center text-[#674836]'],
    [/text-stone-800/g, 'text-white'],
    [/text-stone-600/g, 'text-white/80'],
]);

// LeadershipSection
replaceInFileRegex(path.join(sectionsDir, 'LeadershipSection.tsx'), [
    [/bg-primary/g, 'bg-[#5A3F2E]'],
    [/border-stone-700/g, 'border-white/20'],
    [/text-stone-400/g, 'text-white/60'],
]);

// ContactSection
replaceInFileRegex(path.join(sectionsDir, 'ContactSection.tsx'), [
    [/className="py-24 bg-white relative"/g, 'className="py-24 bg-transparent relative"'],
    [/bg-stone-50/g, 'bg-white/5 border border-white/10'],
    [/text-primary/g, 'text-white'],
    [/text-stone-600/g, 'text-white/80'],
    [/text-stone-400/g, 'text-white/60'],
    [/border-stone-200/g, 'border-white/20'],
    [/text-stone-700/g, 'text-white/90'],
    [/bg-white/g, 'bg-white/10 text-white'], // form inputs
]);

// Footer
replaceInFileRegex(path.join(componentsDir, 'Footer.tsx'), [
    [/bg-stone-50/g, 'bg-transparent'],
    [/border-stone-200/g, 'border-white/10'],
    [/text-primary/g, 'text-white'],
    [/text-stone-500/g, 'text-white/60'],
    [/text-stone-400/g, 'text-white/40'],
]);

// Navbar
replaceInFileRegex(path.join(componentsDir, 'Navbar.tsx'), [
    [/text-stone-600/g, 'text-white/80'],
    [/border-stone-200\/20/g, 'border-white/10'],
    [/text-primary/g, 'text-white'],
]);

console.log("Replacements complete.");
