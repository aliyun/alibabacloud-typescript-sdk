// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveDesktopGroupConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the cloud desktop group configuration to remove.
   * 
   * @example
   * demo-config
   */
  configName?: string;
  /**
   * @remarks
   * The ID of the cloud desktop group.
   * 
   * @example
   * dg-2i8qxpv6t1a03****
   */
  desktopGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      configName: 'ConfigName',
      desktopGroupId: 'DesktopGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configName: 'string',
      desktopGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

