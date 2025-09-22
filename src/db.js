const fs = require('fs/promises');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/db.json');
const BACKUP_PATH = path.join(__dirname, '../data/backups');


function getData() {
  return fs.readFile(DB_PATH);
}

function saveDB(data) {
  
  return backupDB().then(() =>
    fs.writeFile(DB_PATH, JSON.stringify(data, null, 2))
  );
}

function parseData(databaseData, note) {
  var db = JSON.parse(databaseData);
  db.notes.push(note);
  return db;
}

function insert(note) {
  if (note == undefined || note.trim() === '') {
    throw new Error('Data is null');
  }
  return getData()
    .then((data) => parseData(data, note))
    .then(saveDB);
}

function backupDB() {
  return fs.mkdir(BACKUP_PATH, { recursive: true })
    .then(() => {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFile = path.join(BACKUP_PATH, `db-${timestamp}.json`);
      return fs.copyFile(DB_PATH, backupFile);
    })
    .catch(() => { /* ignore backup errors */ });
}

module.exports = { insert, getData, saveDB };
