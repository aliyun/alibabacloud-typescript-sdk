// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentlessTaskCountRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The target instance.
   * 
   * @example
   * s-m5edddcwq7d57d******
   */
  target?: string;
  /**
   * @remarks
   * The detection target. Valid values:
   * 
   * - **3**: User snapshot detection.
   * - **4**: Custom image detection.
   * 
   * @example
   * 3
   */
  targetType?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      target: 'Target',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      target: 'string',
      targetType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

