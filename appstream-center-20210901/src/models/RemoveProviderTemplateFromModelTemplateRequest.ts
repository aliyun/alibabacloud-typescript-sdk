// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveProviderTemplateFromModelTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target model group. If both resources are valid and the association has been removed, repeated calls return a success response. The provider configuration and models are retained after the removal.
   * 
   * This parameter is required.
   * 
   * @example
   * mt-example
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The ID of the third-party provider configuration selected by the current tenant. You can obtain this value from ListModelProviderTemplates.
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

