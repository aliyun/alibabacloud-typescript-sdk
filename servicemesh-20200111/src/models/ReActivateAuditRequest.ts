// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReActivateAuditRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to recreate the ASM audit log. Valid values:
   * 
   * - true: Recreates the ASM audit log.
   * 
   * - false: Does not recreate the ASM audit log.
   * 
   * @example
   * true
   */
  enableAudit?: boolean;
  /**
   * @remarks
   * The ID of the ASM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c5bf9eb05c4424b89985d6536a809****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      enableAudit: 'EnableAudit',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableAudit: 'boolean',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

