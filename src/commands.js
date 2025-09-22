const args = process.argv;
const db = require('./db');

switch (args[2]) {
  
  case 'new':
    try {
      db.insert(args[3]);
    } catch (err) {
      console.error(err.message);
    }
    break;

  
  case 'get':
    db.getData().then((data) => {
      if (args[3] && RegExp(/^\d+$/).test(args[3])) {
        let index = parseInt(args[3]) - 1;
        let jsonData = JSON.parse(data.toString());
        if (index > -1 && index < jsonData.notes.length) {
          console.log(jsonData.notes[index]);
        } else {
          console.error('Please select proper note');
        }
      } else {
        console.log(data.toString());
      }
    }).catch(err => console.error("Error reading data:", err.message));
    break;

  
  case 'update':
    db.getData().then((data) => {
      if (args[3] && RegExp(/^\d+$/).test(args[3])) {
        let index = parseInt(args[3]) - 1;
        let jsonData = JSON.parse(data.toString());
        if (index > -1 && index < jsonData.notes.length) {
          jsonData.notes[index] = args[4];
          db.saveDB(jsonData);
          console.log('Data is saved');
        } else {
          console.error('Please select proper note');
        }
      } else {
        console.error('Please select a proper note for update');
      }
    }).catch(err => console.error("Error updating:", err.message));
    break;

  
  case 'delete':
    db.getData().then((data) => {
      if (args[3] && /^\d+$/.test(args[3])) {
        const index = parseInt(args[3], 10) - 1;
        const jsonData = JSON.parse(data.toString());
        if (index > -1 && index < jsonData.notes.length) {
          jsonData.notes.splice(index, 1);
          db.saveDB(jsonData);
          console.log('Note deleted');
        } else {
          console.error('Please select proper note to delete');
        }
      } else {
        console.error('Please provide index number to delete (e.g. node index.js delete 2)');
      }
    }).catch(err => console.error("Error deleting:", err.message));
    break;

  default:
    console.log('Incorrect request argument. Use: new|get|update|delete');
    break;
}
