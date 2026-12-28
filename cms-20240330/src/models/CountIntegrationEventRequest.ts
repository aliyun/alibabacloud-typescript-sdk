// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountIntegrationEventRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the workspace where the integration access policy resides.
   * 
   * @example
   * default-cms-0000000000000000-cn-hangzhou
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

