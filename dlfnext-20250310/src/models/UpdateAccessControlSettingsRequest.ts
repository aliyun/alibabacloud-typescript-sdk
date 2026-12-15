// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAccessControlSettingsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether Catalog visibility control is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   */
  catalogVisibilityEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      catalogVisibilityEnabled: 'catalogVisibilityEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogVisibilityEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

