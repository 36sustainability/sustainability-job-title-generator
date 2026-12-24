import haltungText from '../begriffe/1-haltung.txt?raw';
import fachgebietText from '../begriffe/2-fachgebiet.txt?raw';
import rolleText from '../begriffe/3-rolle.txt?raw';
import quellenText from '../begriffe/quellen.txt?raw';

// All terms and sources live in src/begriffe/*.txt. Edit them there, not here.
const parseLines = (text) =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

export const qualifiers = parseLines(haltungText);
export const specializations = parseLines(fachgebietText);
export const roles = parseLines(rolleText);

export const sources = parseLines(quellenText).map((line) => {
  const [title, url] = line.split('|').map((part) => part.trim());
  return { title, url };
});

export const getTotalCombinations = () => {
  return qualifiers.length * specializations.length * roles.length;
};

// Helper function to get random element
export const getRandomElement = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

// True for doubled words such as "Circular Circular Economy"
export const isRepetitive = (qualifier, specialization) => {
  const stem = (word) => word.toLowerCase().replace(/^sustainab.*/, 'sustainab');
  const words = (text) => text.split(/[\s-]+/).map(stem);
  return words(qualifier).some((word) => words(specialization).includes(word));
};

// Generate a complete title
export const generateJobTitle = () => {
  const qualifier = getRandomElement(qualifiers);
  return {
    qualifier,
    specialization: getRandomElement(specializations.filter((s) => !isRepetitive(qualifier, s))),
    role: getRandomElement(roles)
  };
};

// Generate formatted title string
export const generateJobTitleString = () => {
  const { qualifier, specialization, role } = generateJobTitle();
  return `${qualifier} ${specialization} ${role}`;
};
