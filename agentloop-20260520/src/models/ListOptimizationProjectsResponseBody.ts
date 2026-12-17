// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OptimizationProjectSummary } from "./OptimizationProjectSummary";


export class ListOptimizationProjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of items per page for the current query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * An empty string indicates that the last page has been reached.
   * 
   * @example
   * eyJ2IjoxLCJsayI6ImRpbmd0YWxrLXFhIn0.9-SlYAIYfBTWhYruMsV3m1UPW0JDDb1GDtwT5aTT0Wg
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of optimization projects.
   * 
   * @example
   * [{"projectName":"dingtalk-qa","status":"Active"}]
   */
  projects?: OptimizationProjectSummary[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6A-7B8C9D0E1F2A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of optimization projects in the Active state within the space.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      projects: 'projects',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      projects: { 'type': 'array', 'itemType': OptimizationProjectSummary },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.projects)) {
      $dara.Model.validateArray(this.projects);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

