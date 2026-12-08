const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function formatLine(task) {
  const box = task.done ? '[x]' : '[ ]';
  return `#${task.id} ${box} ${task.title}`;
}

function findIndexById(data, idText) {
  if (!/^\d+$/.test(idText || '')) return -1;
  const id = Number(idText);
  return data.tasks.findIndex(t => t.id === id);
}

function cmdAdd(args) {
  const title = args.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function cmdList() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const lines = [...data.tasks].sort((a, b) => a.id - b.id).map(formatLine);
  console.log(lines.join('\n'));
}

function cmdDone(args) {
  const data = load();
  const index = findIndexById(data, args[0]);
  if (index === -1) fail(`Không có việc #${args[0] || ''}.`);
  data.tasks[index].done = true;
  save(data);
  console.log(`Đã xong #${data.tasks[index].id}: ${data.tasks[index].title}`);
}

function cmdRename(args) {
  const data = load();
  const index = findIndexById(data, args[0]);
  if (index === -1) fail(`Không có việc #${args[0] || ''}.`);
  const title = args.slice(1).join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  data.tasks[index].title = title;
  save(data);
  console.log(`Đã đổi tên #${data.tasks[index].id}: ${data.tasks[index].title}`);
}

function main(argv) {
  const [command, ...args] = argv;
  if (command === 'add') cmdAdd(args);
  else if (command === 'list') cmdList();
  else if (command === 'done') cmdDone(args);
  else if (command === 'rename') cmdRename(args);
  else fail(`Lệnh không rõ: "${command || ''}". Dùng: add, list, done, rename.`);
}

main(process.argv.slice(2));
