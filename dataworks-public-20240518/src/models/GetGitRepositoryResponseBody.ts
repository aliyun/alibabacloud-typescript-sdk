// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGitRepositoryResponseBodyGitRepositoryManagedBranches extends $dara.Model {
  /**
   * @remarks
   * The name of the system branch.
   * 
   * @example
   * example
   */
  name?: string;
  /**
   * @remarks
   * The branch role. Only SystemSave is supported in this batch.
   * 
   * @example
   * example
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGitRepositoryResponseBodyGitRepository extends $dara.Model {
  /**
   * @remarks
   * The code synchronization status.
   * 
   * @example
   * example
   */
  codeSyncStatus?: string;
  /**
   * @remarks
   * The connection configuration in JSON format. The private key is always masked as ******.
   * 
   * @example
   * example
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The connection and authentication mode.
   * 
   * @example
   * example
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The creation time in milliseconds.
   * 
   * @example
   * 1
   */
  createTime?: number;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * example
   */
  creator?: string;
  /**
   * @remarks
   * The code repository configuration identifier.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The branches managed by the system.
   * 
   * @example
   * example
   */
  managedBranches?: GetGitRepositoryResponseBodyGitRepositoryManagedBranches[];
  /**
   * @remarks
   * The reason why synchronization failed to start.
   * 
   * @example
   * example
   */
  message?: string;
  /**
   * @remarks
   * The modifier.
   * 
   * @example
   * example
   */
  modifier?: string;
  /**
   * @remarks
   * The modification time in milliseconds.
   * 
   * @example
   * 1
   */
  modifyTime?: number;
  /**
   * @remarks
   * The workspace identifier.
   * 
   * @example
   * 1
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      codeSyncStatus: 'CodeSyncStatus',
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      createTime: 'CreateTime',
      creator: 'Creator',
      id: 'Id',
      managedBranches: 'ManagedBranches',
      message: 'Message',
      modifier: 'Modifier',
      modifyTime: 'ModifyTime',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeSyncStatus: 'string',
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
      createTime: 'number',
      creator: 'string',
      id: 'string',
      managedBranches: { 'type': 'array', 'itemType': GetGitRepositoryResponseBodyGitRepositoryManagedBranches },
      message: 'string',
      modifier: 'string',
      modifyTime: 'number',
      projectId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.managedBranches)) {
      $dara.Model.validateArray(this.managedBranches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGitRepositoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The resource details.
   * 
   * @example
   * example
   */
  gitRepository?: GetGitRepositoryResponseBodyGitRepository;
  /**
   * @remarks
   * The request identifier.
   * 
   * @example
   * request-id
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      gitRepository: 'GitRepository',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitRepository: GetGitRepositoryResponseBodyGitRepository,
      requestId: 'string',
    };
  }

  validate() {
    if(this.gitRepository && typeof (this.gitRepository as any).validate === 'function') {
      (this.gitRepository as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

