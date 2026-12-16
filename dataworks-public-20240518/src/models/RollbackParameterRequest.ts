// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RollbackParameterRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parameter to roll back. You can obtain the ID from the `PagingInfo.Parameters[].Id` field in the response of the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The historical version number to restore, which must be less than the current version number. You can obtain the version number from the `PagingInfo.ParameterVersion[].Version` field in the response of the [ListParameterVersions](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameterVersions) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  rollbackVersion?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      rollbackVersion: 'RollbackVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      rollbackVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

