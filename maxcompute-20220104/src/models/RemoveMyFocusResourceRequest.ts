// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveMyFocusResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the project or quota to unwatch.
   * 
   * This parameter is required.
   * 
   * @example
   * example_project
   */
  resName?: string;
  /**
   * @remarks
   * The type of the resource to unwatch. Use PROJECT for projects.
   * 
   * This parameter is required.
   * 
   * @example
   * PROJECT
   */
  resType?: string;
  static names(): { [key: string]: string } {
    return {
      resName: 'resName',
      resType: 'resType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resName: 'string',
      resType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

