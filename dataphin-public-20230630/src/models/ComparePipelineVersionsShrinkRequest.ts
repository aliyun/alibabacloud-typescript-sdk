// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ComparePipelineVersionsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the pipeline and version numbers to be compared. If only PipelineId is provided, the current draft and the online version are compared.
   * 
   * This parameter is required.
   */
  compareCommandShrink?: string;
  /**
   * @remarks
   * The request context information.
   * 
   * This parameter is required.
   */
  contextShrink?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      compareCommandShrink: 'CompareCommand',
      contextShrink: 'Context',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compareCommandShrink: 'string',
      contextShrink: 'string',
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

