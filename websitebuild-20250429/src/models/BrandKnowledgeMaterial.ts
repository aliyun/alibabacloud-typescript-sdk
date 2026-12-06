// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeMaterial extends $dara.Model {
  /**
   * @remarks
   * The document ID of the current available version.
   * 
   * @example
   * bkd_example001
   */
  currentDocumentId?: string;
  /**
   * @remarks
   * Specifies whether the material is enabled for retrieval.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The error message displayed when a single page fails to be imported.
   * 
   * @example
   * Material quota exceeded
   */
  importErrorMessage?: string;
  /**
   * @remarks
   * The import status of the web material.
   * 
   * @example
   * SUCCEEDED
   */
  importStatus?: string;
  /**
   * @remarks
   * The ID of the brand knowledge base.
   * 
   * @example
   * bkb_example001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The ID of the brand material.
   * 
   * @example
   * bkm_example001
   */
  materialId?: string;
  /**
   * @remarks
   * The name of the material.
   * 
   * @example
   * Official website product introduction
   */
  name?: string;
  /**
   * @remarks
   * The document ID of the new version being processed.
   * 
   * @example
   * bkd_example002
   */
  pendingDocumentId?: string;
  /**
   * @remarks
   * The source type of the material.
   * 
   * @example
   * WEB
   */
  sourceType?: string;
  /**
   * @remarks
   * The source web address of the material.
   * 
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  /**
   * @remarks
   * The business status of the material.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The version number of the record, which is used to detect concurrent modifications.
   * 
   * @example
   * 2
   */
  version?: number;
  /**
   * @remarks
   * The ID of the Wanxiaozhi site.
   * 
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      currentDocumentId: 'CurrentDocumentId',
      enabled: 'Enabled',
      importErrorMessage: 'ImportErrorMessage',
      importStatus: 'ImportStatus',
      knowledgeBaseId: 'KnowledgeBaseId',
      materialId: 'MaterialId',
      name: 'Name',
      pendingDocumentId: 'PendingDocumentId',
      sourceType: 'SourceType',
      sourceUrl: 'SourceUrl',
      status: 'Status',
      version: 'Version',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentDocumentId: 'string',
      enabled: 'boolean',
      importErrorMessage: 'string',
      importStatus: 'string',
      knowledgeBaseId: 'string',
      materialId: 'string',
      name: 'string',
      pendingDocumentId: 'string',
      sourceType: 'string',
      sourceUrl: 'string',
      status: 'string',
      version: 'number',
      websiteId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

