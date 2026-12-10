// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestModelProviderConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the configuration selected by the current tenant in the provider list.
   * 
   * This parameter is required.
   * 
   * @example
   * mpt-example
   */
  providerTemplateId?: string;
  static names(): { [key: string]: string } {
    return {
      providerTemplateId: 'ProviderTemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerTemplateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

