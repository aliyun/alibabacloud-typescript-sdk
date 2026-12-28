// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitCmsAlertResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the workspace for which to initialize alert resources. Only English letters, digits, periods (`.`), underscores (`_`), and hyphens (`-`) are supported. If this parameter is omitted, the service searches for an existing default workspace within the scope of the requested region.
   * 
   * @example
   * ws-1
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

