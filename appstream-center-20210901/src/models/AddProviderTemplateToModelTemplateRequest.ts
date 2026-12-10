// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddProviderTemplateToModelTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target model group. If the configuration has already been added, repeated calls return a success response.
   * 
   * This parameter is required.
   * 
   * @example
   * mt-example
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The ID of the third-party provider configuration selected by the current tenant, which is obtained from ListModelProviderTemplates.
   * 
   * This parameter is required.
   * 
   * @example
   * mpt-example
   */
  providerTemplateId?: string;
  static names(): { [key: string]: string } {
    return {
      modelTemplateId: 'ModelTemplateId',
      providerTemplateId: 'ProviderTemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelTemplateId: 'string',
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

