// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPGHbaConfigRequestHbaItem extends $dara.Model {
  /**
   * @remarks
   * The IP address or CIDR block from which users are allowed to connect to the database. A value of 0.0.0.0/0 allows users to connect from any IP address.
   * 
   * This parameter is required.
   * 
   * @example
   * 0.0.0.0/0
   */
  address?: string;
  /**
   * @remarks
   * The name of the database. Specifies the databases that users are allowed to access. A value of all allows users to access all databases.
   * 
   * To specify multiple databases, separate them with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * all
   */
  database?: string;
  /**
   * @remarks
   * The subnet mask. If **Address** is an IP address, you can use this parameter to specify the subnet mask for that IP address.
   * 
   * @example
   * 0
   */
  mask?: string;
  /**
   * @remarks
   * The authentication method. Valid values:
   * - **trust**
   * - **reject**
   * - **scram-sha-256**
   * - **md5**
   * - **password**
   * - **gss**
   * - **sspi**
   * - **ldap**
   * - **radius**
   * - **cert**
   * - **pam**
   * 
   * This parameter is required.
   * 
   * @example
   * ldap
   */
  method?: string;
  /**
   * @remarks
   * The optional parameters for the authentication method. This parameter is required when LDAP authentication is used. For more information about this parameter, see [Authentication Methods](https://www.postgresql.org/docs/11/auth-methods.html).
   * 
   * @example
   * ldapserver=192.168.XX.XX ldapbasedn="CN=Users,DC=pgsqldomain,DC=net" ldapbinddn="CN=pgadminuser,CN=Users,DC=pgsqldomain,DC=net" ldapbindpasswd="Test123!" ldapsearchattribute="sAMAccountName"
   */
  option?: string;
  /**
   * @remarks
   * The priority of the record. Valid values: 0 to 10000. A value of 0 indicates the highest priority.
   * 
   * This parameter identifies each record. When adding a record, the PriorityId value must not duplicate that of any existing record. When modifying or deleting a record, the PriorityId value must match that of an existing record to locate the target record.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  priorityId?: number;
  /**
   * @remarks
   * The connection type. Valid values:
   * - **host**: The record matches TCP/IP connections, including both SSL and non-SSL connections.
   * - **hostssl**: The record matches only TCP/IP connections established over SSL.
   * - **hostnossl**: The record matches only TCP/IP connections established without SSL.
   * > If you use the hostssl connection type, you must enable SSL encryption. For more information, see [SSL encryption](https://help.aliyun.com/document_detail/229518.html).
   * 
   * This parameter is required.
   * 
   * @example
   * host
   */
  type?: string;
  /**
   * @remarks
   * The users that are allowed to access the database. Enter the usernames of the instance. To specify multiple users, separate them with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * ldapuser
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      database: 'Database',
      mask: 'Mask',
      method: 'Method',
      option: 'Option',
      priorityId: 'PriorityId',
      type: 'Type',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      database: 'string',
      mask: 'string',
      method: 'string',
      option: 'string',
      priorityId: 'number',
      type: 'string',
      user: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyPGHbaConfigRequest extends $dara.Model {
  /**
   * @remarks
   * A reserved parameter. You do not need to configure this parameter.
   * 
   * @example
   * 1
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID. You can call DescribeDBInstances to query the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pgm-bp1lymyn1v3i****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The list of AD domain service information entries.
   * 
   * This parameter is required.
   */
  hbaItem?: ModifyPGHbaConfigRequestHbaItem[];
  /**
   * @remarks
   * The operation type. The following methods are supported for modifying AD domain service information:
   * - **add**: Adds one or more records. The PriorityId value of the new records cannot duplicate that of existing records.
   * - **delete**: Deletes one or more records. Records whose **PriorityId** values match those specified are deleted from the current configuration.
   * - **modify**: Modifies one or more records. Records whose **PriorityId** values match those specified are modified in the current configuration.
   * - **update**: Performs a full update. The current configuration is overwritten with the configuration you specify.
   * 
   * This parameter is required.
   * 
   * @example
   * add
   */
  opsType?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      hbaItem: 'HbaItem',
      opsType: 'OpsType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      DBInstanceId: 'string',
      hbaItem: { 'type': 'array', 'itemType': ModifyPGHbaConfigRequestHbaItem },
      opsType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.hbaItem)) {
      $dara.Model.validateArray(this.hbaItem);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

