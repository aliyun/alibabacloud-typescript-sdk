// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeDocument extends $dara.Model {
  contentSufficient?: boolean;
  contentType?: string;
  createdAt?: number;
  deletable?: boolean;
  displayTitle?: string;
  docCategory?: string;
  documentId?: string;
  enabled?: boolean;
  errorCode?: string;
  errorMessage?: string;
  fileSize?: number;
  keyTopics?: string[];
  /**
   * @example
   * bkb_example001
   */
  knowledgeBaseId?: string;
  /**
   * @example
   * bkm_example001
   */
  materialId?: string;
  oneLineSummary?: string;
  originalName?: string;
  projectId?: string;
  readyAt?: number;
  status?: string;
  statusMessage?: string;
  summaryErrorCode?: string;
  summaryStatus?: string;
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      contentSufficient: 'ContentSufficient',
      contentType: 'ContentType',
      createdAt: 'CreatedAt',
      deletable: 'Deletable',
      displayTitle: 'DisplayTitle',
      docCategory: 'DocCategory',
      documentId: 'DocumentId',
      enabled: 'Enabled',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      fileSize: 'FileSize',
      keyTopics: 'KeyTopics',
      knowledgeBaseId: 'KnowledgeBaseId',
      materialId: 'MaterialId',
      oneLineSummary: 'OneLineSummary',
      originalName: 'OriginalName',
      projectId: 'ProjectId',
      readyAt: 'ReadyAt',
      status: 'Status',
      statusMessage: 'StatusMessage',
      summaryErrorCode: 'SummaryErrorCode',
      summaryStatus: 'SummaryStatus',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentSufficient: 'boolean',
      contentType: 'string',
      createdAt: 'number',
      deletable: 'boolean',
      displayTitle: 'string',
      docCategory: 'string',
      documentId: 'string',
      enabled: 'boolean',
      errorCode: 'string',
      errorMessage: 'string',
      fileSize: 'number',
      keyTopics: { 'type': 'array', 'itemType': 'string' },
      knowledgeBaseId: 'string',
      materialId: 'string',
      oneLineSummary: 'string',
      originalName: 'string',
      projectId: 'string',
      readyAt: 'number',
      status: 'string',
      statusMessage: 'string',
      summaryErrorCode: 'string',
      summaryStatus: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.keyTopics)) {
      $dara.Model.validateArray(this.keyTopics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

