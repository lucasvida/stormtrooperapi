import debug from 'debug';
import mongoist from 'mongoist';
import config from 'config';

// Configuração do MongoDB

const log = debug('livro_node_js:config:mongoist');
const db = mongoist(config.get('mongo.uri'));
db.on('error', (err) => {
  log('Erro de conexão com o MongoDB:', err);
});

export default db;
