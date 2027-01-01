const ProxyServer = require('./proxy-server');

// Creating a ProxyServer writes ca-cert.pem and ca-key.pem if they are missing.
// Do it once here: parallel test workers would otherwise all write the files at
// the same time and read each other's half-written ones.
module.exports = () => {
  new ProxyServer(0);
};
