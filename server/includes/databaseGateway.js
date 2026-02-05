const
    lowdb = require('lowdb'),
    FileSync = require('lowdb/adapters/FileSync'),
    path = require('path'),
    adapter = new FileSync(path.join(__dirname, '../maindb.json')),
    db = lowdb(adapter);

db.defaults({
    admin: {
        username: 'permenbyte',
        password: 'e10adc3949ba59abbe56e057f20f883e', // MD5 hash of 'plmokn123@'
        loginToken: '',
        logs: [],
        ipLog: []
    },
    users: [{
        username: 'permenbyte',
        password: 'e10adc3949ba59abbe56e057f20f883e', // MD5 hash of 'plmokn123@'
        role: 'admin',
        loginToken: '',
        createdAt: new Date().toISOString()
    }],
    clients: []
}).write()

class clientdb {
    constructor(clientID) {
        let cdb = lowdb(new FileSync(path.join(__dirname, '../clientData/') + clientID + '.json'))
        cdb.defaults({
            clientID,
            CommandQue: [],
            SMSData: [],
            CallData: [],
            contacts: [],
            wifiNow: [],
            wifiLog: [],
            clipboardLog: [],
            notificationLog: [],
            enabledPermissions: [],
            apps: [],
            GPSData: [],
            GPSSettings: {
                updateFrequency: 0
            },
            downloads: [],
            currentFolder: []
        }).write()
        return cdb;
    }
}

module.exports = {
    maindb: db,
    clientdb: clientdb,
};


