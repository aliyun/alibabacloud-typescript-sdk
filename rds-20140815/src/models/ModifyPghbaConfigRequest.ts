// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPGHbaConfigRequestHbaItem extends $dara.Model {
  /**
   * @remarks
   * The IP address or CIDR block from which users are allowed to access the database. A value of 0.0.0.0/0 indicates that users are allowed to access the database from all IP addresses.
   * 
   * This parameter is required.
   * 
   * @example
   * 0.0.0.0/0
   */
  address?: string;
  /**
   * @remarks
   * The name of the database that users are allowed to access. A value of all indicates that users are allowed to access all databases.
   * 
   * If you specify multiple databases, separate them with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * all
   */
  database?: string;
  /**
   * @remarks
   * The subnet mask. If **Address** is an IP address, you can use this parameter to specify the subnet mask of the IP address.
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
   * The optional parameters for the authentication method. In this example, LDAP authentication is used and this parameter must be configured. For more information about the parameters, see [Authentication Methods](https://www.postgresql.org/docs/11/auth-methods.html).
   * 
   * @example
   * ldapserver=192.168.XX.XX ldapbasedn="CN=Users,DC=pgsqldomain,DC=net" ldapbinddn="CN=pgadminuser,CN=Users,DC=pgsqldomain,DC=net" ldapbindpasswd="Test123!" ldapsearchattribute="sAMAccountName"
   */
  option?: string;
  /**
   * @remarks
   * The priority of the record. Valid values: 0 to 10000. A value of 0 indicates the highest priority.
   * 
   * This parameter is used to identify each record. When you add a record, the priority cannot be the same as that of an existing record. When you modify or delete a record, the priority must be the same as the PriorityId of the existing record to match the record.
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
   * - **host**: The record authenticates TCP/IP connections, including SSL and non-SSL connections.
   * - **hostssl**: The record authenticates only TCP/IP connections established over SSL.
   * - **hostnossl**: The record authenticates only TCP/IP connections established without SSL.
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
   * The users who are allowed to access the database. Enter the usernames of the instance. If you specify multiple users, separate them with commas (,).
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
   * The reserved parameter. No configuration is required.
   * 
   * @example
   * 1
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID. You can call the DescribeDBInstances operation to query the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pgm-bp1lymyn1v3i****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The list of AD domain service information.
   * 
   * This parameter is required.
   */
  hbaItem?: ModifyPGHbaConfigRequestHbaItem[];
  /**
   * @remarks
   * The configuration type. You can use one of the following methods to modify the Active Directory (AD) domain service information.
   * - **add**: Adds one or more records. The PriorityId parameter of the new records cannot be the same as that of existing records.
   * - **delete**: Deletes one or more records. The records whose **PriorityId** parameter values match the specified values are deleted from the current configuration.
   * - **modify**: Modifies one or more records. The records whose **PriorityId** parameter values match the specified values are modified in the current configuration.
   * - **update**: Fully updates the configuration. The current configuration is overwritten by the passed configuration.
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

