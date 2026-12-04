// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAutoMvProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic materialized views. Default value: false, which indicates that automatic materialized views are disabled.
   */
  enable?: boolean;
  /**
   * @remarks
   * The storage quota for automatic materialized views, in GB. If this parameter is omitted or set to -1, the existing quota is not adjusted.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
      storageSize: 'storageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      storageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

