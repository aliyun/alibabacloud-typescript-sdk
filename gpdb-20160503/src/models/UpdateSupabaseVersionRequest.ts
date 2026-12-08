// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSupabaseVersionRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable schema multi-tenant mode. Set the value to true to enable multi-tenant mode for an existing single-tenant instance. If you do not specify this parameter, the original version upgrade behavior is retained. Multi-tenant mode cannot be disabled for instances where it is already enabled.
   */
  enableMultiTenant?: boolean;
  /**
   * @remarks
   * The target minor version. You can query the supported upgrade versions for the current project by calling GetSupabaseUpdateVersion.
   * 
   * @example
   * 20240731
   */
  minorVersion?: string;
  /**
   * @remarks
   * The ID of the Supabase project.
   * 
   * This parameter is required.
   * 
   * @example
   * spb-xxxx
   */
  projectId?: string;
  /**
   * @remarks
   * The region ID. It specifies the region for the query or operation.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      enableMultiTenant: 'EnableMultiTenant',
      minorVersion: 'MinorVersion',
      projectId: 'ProjectId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableMultiTenant: 'boolean',
      minorVersion: 'string',
      projectId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

