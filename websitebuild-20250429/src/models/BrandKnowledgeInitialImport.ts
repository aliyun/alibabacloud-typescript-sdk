// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfileAnalysis } from "./BrandKnowledgeProfileAnalysis";


export class BrandKnowledgeInitialImport extends $dara.Model {
  analysis?: BrandKnowledgeProfileAnalysis;
  /**
   * @example
   * 3
   */
  completedCount?: number;
  documentIds?: string[];
  /**
   * @example
   * BrandKnowledge.ImportFailed
   */
  errorCode?: string;
  /**
   * @example
   * 网页读取失败
   */
  errorMessage?: string;
  /**
   * @example
   * 1
   */
  expectedVersion?: number;
  /**
   * @example
   * bkb_example001
   */
  knowledgeBaseId?: string;
  /**
   * @example
   * COMPLETE
   */
  phase?: string;
  /**
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @example
   * bki_example001
   */
  taskId?: string;
  /**
   * @example
   * 4
   */
  totalCount?: number;
  urls?: string[];
  /**
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      analysis: 'Analysis',
      completedCount: 'CompletedCount',
      documentIds: 'DocumentIds',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      expectedVersion: 'ExpectedVersion',
      knowledgeBaseId: 'KnowledgeBaseId',
      phase: 'Phase',
      status: 'Status',
      taskId: 'TaskId',
      totalCount: 'TotalCount',
      urls: 'Urls',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysis: BrandKnowledgeProfileAnalysis,
      completedCount: 'number',
      documentIds: { 'type': 'array', 'itemType': 'string' },
      errorCode: 'string',
      errorMessage: 'string',
      expectedVersion: 'number',
      knowledgeBaseId: 'string',
      phase: 'string',
      status: 'string',
      taskId: 'string',
      totalCount: 'number',
      urls: { 'type': 'array', 'itemType': 'string' },
      websiteId: 'string',
    };
  }

  validate() {
    if(this.analysis && typeof (this.analysis as any).validate === 'function') {
      (this.analysis as any).validate();
    }
    if(Array.isArray(this.documentIds)) {
      $dara.Model.validateArray(this.documentIds);
    }
    if(Array.isArray(this.urls)) {
      $dara.Model.validateArray(this.urls);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

