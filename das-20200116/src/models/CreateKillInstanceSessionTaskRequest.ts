// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKillInstanceSessionTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The database account that has the permissions to terminate sessions.
   * 
   * This parameter is required.
   * 
   * @example
   * testUser
   */
  dbUser?: string;
  /**
   * @remarks
   * The password of the database account.
   * 
   * This parameter is required.
   * 
   * @example
   * testPassword
   */
  dbUserPassword?: string;
  /**
   * @remarks
   * The list of ignored accounts. Sessions of the accounts in this list are not terminated.
   * 
   * > The data format is a JSON array string, such as [\"DatabaseAccount1\",\"DatabaseAccount2\"\]. Separate multiple database accounts with commas (,).
   * 
   * @example
   * [\"db_user1\",\"db_user2\"]
   */
  ignoredUsers?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-2ze8g2am97624****
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether to terminate all sessions. Valid values:
   * 
   * - **true**: Yes.
   * 
   * - **false**: No.
   * 
   * > If this parameter is set to **true**, sessions of the accounts specified in the **IgnoredUsers** request parameter, sessions of Alibaba Cloud internal operations accounts, and **Binlog Dump** sessions are not terminated.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  killAllSessions?: boolean;
  /**
   * @remarks
   * The node ID.
   * 
   * > For a PolarDB for MySQL instance, you must specify the node ID. If the node ID is not specified and the **KillAllSessions** request parameter is set to **true** (which means terminating all sessions), the system traverses all nodes of the PolarDB for MySQL instance and terminates the ongoing sessions on each node.
   * 
   * @example
   * pi-bp1v203xzzh0a****
   */
  nodeId?: string;
  /**
   * @remarks
   * The list of session IDs to be terminated.
   * 
   * > The data format is a JSON array, such as [SessionID1,SessionID2\]. Separate multiple session IDs with commas (,). If the **KillAllSessions** request parameter is set to **true** (which means terminating all sessions), this list is ignored.
   * 
   * @example
   * [10805639,10805623,10805645,10805553,10805566,10805616]
   */
  sessionIds?: string;
  static names(): { [key: string]: string } {
    return {
      dbUser: 'DbUser',
      dbUserPassword: 'DbUserPassword',
      ignoredUsers: 'IgnoredUsers',
      instanceId: 'InstanceId',
      killAllSessions: 'KillAllSessions',
      nodeId: 'NodeId',
      sessionIds: 'SessionIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbUser: 'string',
      dbUserPassword: 'string',
      ignoredUsers: 'string',
      instanceId: 'string',
      killAllSessions: 'boolean',
      nodeId: 'string',
      sessionIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

