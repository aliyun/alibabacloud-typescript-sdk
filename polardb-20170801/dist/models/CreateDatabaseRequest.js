"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateDatabaseRequest = void 0;
// This file is auto-generated, don't edit it
const $dara = __importStar(require("@darabonba/typescript"));
class CreateDatabaseRequest extends $dara.Model {
    static names() {
        return {
            accountName: 'AccountName',
            accountPrivilege: 'AccountPrivilege',
            characterSetName: 'CharacterSetName',
            clientToken: 'ClientToken',
            collate: 'Collate',
            ctype: 'Ctype',
            DBClusterId: 'DBClusterId',
            DBDescription: 'DBDescription',
            DBName: 'DBName',
            dryRun: 'DryRun',
            ownerAccount: 'OwnerAccount',
            ownerId: 'OwnerId',
            resourceOwnerAccount: 'ResourceOwnerAccount',
            resourceOwnerId: 'ResourceOwnerId',
        };
    }
    static types() {
        return {
            accountName: 'string',
            accountPrivilege: 'string',
            characterSetName: 'string',
            clientToken: 'string',
            collate: 'string',
            ctype: 'string',
            DBClusterId: 'string',
            DBDescription: 'string',
            DBName: 'string',
            dryRun: 'boolean',
            ownerAccount: 'string',
            ownerId: 'number',
            resourceOwnerAccount: 'string',
            resourceOwnerId: 'number',
        };
    }
    validate() {
        super.validate();
    }
    constructor(map) {
        super(map);
    }
}
exports.CreateDatabaseRequest = CreateDatabaseRequest;
//# sourceMappingURL=CreateDatabaseRequest.js.map