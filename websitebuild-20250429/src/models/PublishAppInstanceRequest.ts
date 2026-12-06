// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishAppInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The artifact digest confirmed by the customer.
   * 
   * @example
   * sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  artifactDigest?: string;
  /**
   * @remarks
   * The business ID.
   * 
   * @example
   * WD20250821161210000001
   */
  bizId?: string;
  /**
   * @remarks
   * The candidate ID confirmed by the customer.
   * 
   * @example
   * cand-123e4567-e89b-42d3-a456-426614174000
   */
  candidateId?: string;
  /**
   * @remarks
   * The deployment channel.
   * 
   * @example
   * PC
   */
  deployChannel?: string;
  /**
   * @remarks
   * The publish description.
   * 
   * @example
   * CREATE_BY_NLB.nlb-jcvs5sm9l8um84zbfa
   */
  description?: string;
  /**
   * @remarks
   * The extension parameters for audit material revision.
   * 
   * @example
   * {}
   */
  ext?: string;
  /**
   * @remarks
   * The idempotency key for confirmation.
   * 
   * @example
   * 123e4567-e89b-42d3-a456-426614174000
   */
  idempotencyKey?: string;
  /**
   * @remarks
   * The logical version number.
   * 
   * @example
   * 111
   */
  logicalNumber?: number;
  /**
   * @remarks
   * The AppID of the target mini program.
   * 
   * @example
   * wx0000000000000000
   */
  platformAppid?: string;
  /**
   * @remarks
   * The plugin declaration hash confirmed by the customer.
   * 
   * @example
   * sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
   */
  pluginDeclarationHash?: string;
  /**
   * @remarks
   * The privacy draft ID confirmed by the customer.
   * 
   * @example
   * draft-123e4567-e89b-42d3-a456-426614174000
   */
  privacyDraftId?: string;
  /**
   * @remarks
   * The privacy statement revision confirmed by the customer.
   * 
   * @example
   * sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  privacyRevision?: string;
  /**
   * @remarks
   * The publish number.
   * 
   * @example
   * 123
   */
  publishNumber?: string;
  /**
   * @remarks
   * The ID of the target publish order to confirm or cancel. It must be consistent when provided together with an action suffix.
   * 
   * @example
   * 10000001
   */
  publishOrderId?: number;
  /**
   * @remarks
   * The upload sequence confirmed by the customer.
   * 
   * @example
   * 1
   */
  uploadSequence?: number;
  /**
   * @remarks
   * The action.
   * 
   * @example
   * BUILD
   */
  weappAction?: string;
  static names(): { [key: string]: string } {
    return {
      artifactDigest: 'ArtifactDigest',
      bizId: 'BizId',
      candidateId: 'CandidateId',
      deployChannel: 'DeployChannel',
      description: 'Description',
      ext: 'Ext',
      idempotencyKey: 'IdempotencyKey',
      logicalNumber: 'LogicalNumber',
      platformAppid: 'PlatformAppid',
      pluginDeclarationHash: 'PluginDeclarationHash',
      privacyDraftId: 'PrivacyDraftId',
      privacyRevision: 'PrivacyRevision',
      publishNumber: 'PublishNumber',
      publishOrderId: 'PublishOrderId',
      uploadSequence: 'UploadSequence',
      weappAction: 'WeappAction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactDigest: 'string',
      bizId: 'string',
      candidateId: 'string',
      deployChannel: 'string',
      description: 'string',
      ext: 'string',
      idempotencyKey: 'string',
      logicalNumber: 'number',
      platformAppid: 'string',
      pluginDeclarationHash: 'string',
      privacyDraftId: 'string',
      privacyRevision: 'string',
      publishNumber: 'string',
      publishOrderId: 'number',
      uploadSequence: 'number',
      weappAction: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

