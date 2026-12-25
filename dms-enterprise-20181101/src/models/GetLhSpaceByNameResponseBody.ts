// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLhSpaceByNameResponseBodyLakehouseSpace extends $dara.Model {
  /**
   * @remarks
   * The user ID of the project workspace creator.
   * 
   * @example
   * 51***
   */
  creatorId?: string;
  /**
   * @remarks
   * The description of the project workspace.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The database ID of the development database.
   * 
   * @example
   * 2435****
   */
  devDbId?: number;
  /**
   * @remarks
   * The database type. Currently, only the following types are supported:
   * - **14**: AnalyticDB for MySQL
   * - **18**: AnalyticDB for PostgreSQL
   * 
   * @example
   * 14
   */
  dwDbType?: string;
  /**
   * @remarks
   * The ID of the project workspace.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * Indicates whether the project workspace is deleted. Valid values:
   * - **true**: The project workspace is deleted.
   * - **false**: The project workspace is not deleted.
   * 
   * @example
   * false
   */
  isDeleted?: boolean;
  /**
   * @remarks
   * The mode of the project workspace. Valid values:
   * - **0**: simple mode
   * - **1**: standard mode
   * 
   * @example
   * 1
   */
  mode?: number;
  /**
   * @remarks
   * The database ID of the production database.
   * 
   * @example
   * 2442****
   */
  prodDbId?: number;
  /**
   * @remarks
   * The project workspace configuration. The following configuration items are supported:
   * - **skipManualRunCheck**: Skips security rule checks for trial runs.
   * - **skipPublishApprove**: Skips approval for publishing and O&M operations.
   * 
   * @example
   * {\"skipManualRunCheck\":true,\"skipPublishApprove\":true}
   */
  spaceConfig?: string;
  /**
   * @remarks
   * The name of the project workspace.
   * 
   * @example
   * test_space
   */
  spaceName?: string;
  /**
   * @remarks
   * The tenant ID of the project workspace.
   * 
   * @example
   * 3***
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      creatorId: 'CreatorId',
      description: 'Description',
      devDbId: 'DevDbId',
      dwDbType: 'DwDbType',
      id: 'Id',
      isDeleted: 'IsDeleted',
      mode: 'Mode',
      prodDbId: 'ProdDbId',
      spaceConfig: 'SpaceConfig',
      spaceName: 'SpaceName',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creatorId: 'string',
      description: 'string',
      devDbId: 'number',
      dwDbType: 'string',
      id: 'number',
      isDeleted: 'boolean',
      mode: 'number',
      prodDbId: 'number',
      spaceConfig: 'string',
      spaceName: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetLhSpaceByNameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The data warehouse development project workspace.
   */
  lakehouseSpace?: GetLhSpaceByNameResponseBodyLakehouseSpace;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FE8CA4A8-AB2D-55B7-BD30-01A4609F40D8
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      lakehouseSpace: 'LakehouseSpace',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      lakehouseSpace: GetLhSpaceByNameResponseBodyLakehouseSpace,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.lakehouseSpace && typeof (this.lakehouseSpace as any).validate === 'function') {
      (this.lakehouseSpace as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

