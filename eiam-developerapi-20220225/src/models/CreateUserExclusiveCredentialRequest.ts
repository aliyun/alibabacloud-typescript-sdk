// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserExclusiveCredentialRequestCredentialContentApiKeyContent extends $dara.Model {
  /**
   * @remarks
   * The value of the API key.
   * 
   * This parameter is required.
   * 
   * @example
   * sk-nsklncmwizncxxxx
   */
  apiKey?: string;
  static names(): { [key: string]: string } {
    return {
      apiKey: 'apiKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateUserExclusiveCredentialRequestCredentialContent extends $dara.Model {
  /**
   * @remarks
   * The credential content for the API key type.
   */
  apiKeyContent?: CreateUserExclusiveCredentialRequestCredentialContentApiKeyContent;
  static names(): { [key: string]: string } {
    return {
      apiKeyContent: 'apiKeyContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKeyContent: CreateUserExclusiveCredentialRequestCredentialContentApiKeyContent,
    };
  }

  validate() {
    if(this.apiKeyContent && typeof (this.apiKeyContent as any).validate === 'function') {
      (this.apiKeyContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateUserExclusiveCredentialRequest extends $dara.Model {
  /**
   * @remarks
   * The content of the credential.
   * 
   * This parameter is required.
   */
  credentialContent?: CreateUserExclusiveCredentialRequestCredentialContent;
  /**
   * @remarks
   * The external unique identifier of the credential.
   * 
   * @example
   * YNWLVQAZMNRROYWKxxx
   */
  credentialExternalId?: string;
  /**
   * @remarks
   * The credential identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * credential_identifier_test
   */
  credentialIdentifier?: string;
  /**
   * @remarks
   * The credential name.
   * 
   * This parameter is required.
   * 
   * @example
   * credential_name
   */
  credentialName?: string;
  /**
   * @remarks
   * The Scenarios label of the credential. Valid values:
   * - llm: Large language model.
   * - saas: Third-party SaaS service.
   * 
   * @example
   * llm
   */
  credentialScenarioLabel?: string;
  /**
   * @remarks
   * The credential type. Valid values:
   * - api_key: API key credential.
   * - oauth_client: OAuth client credential.
   * 
   * This parameter is required.
   * 
   * @example
   * api_key
   */
  credentialType?: string;
  /**
   * @remarks
   * The description of the credential.
   * 
   * @example
   * credential_description
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to return the ciphertext of the encrypted credential.
   * 
   * @example
   * true
   */
  returnCiphertext?: boolean;
  static names(): { [key: string]: string } {
    return {
      credentialContent: 'credentialContent',
      credentialExternalId: 'credentialExternalId',
      credentialIdentifier: 'credentialIdentifier',
      credentialName: 'credentialName',
      credentialScenarioLabel: 'credentialScenarioLabel',
      credentialType: 'credentialType',
      description: 'description',
      returnCiphertext: 'returnCiphertext',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialContent: CreateUserExclusiveCredentialRequestCredentialContent,
      credentialExternalId: 'string',
      credentialIdentifier: 'string',
      credentialName: 'string',
      credentialScenarioLabel: 'string',
      credentialType: 'string',
      description: 'string',
      returnCiphertext: 'boolean',
    };
  }

  validate() {
    if(this.credentialContent && typeof (this.credentialContent as any).validate === 'function') {
      (this.credentialContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

