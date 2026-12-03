// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The top K value for AISearch. This parameter specifies the number of text chunks retrieved from the knowledge base that are most similar to the vector representation of the input text. Valid values: 0 to 100.
   * The sum of `DenseSimilarityTopK` and `SparseSimilarityTopK` must be less than or equal to 200.
   * 
   * Default value: 100.
   * 
   * @example
   * 100
   */
  denseSimilarityTopK?: number;
  /**
   * @remarks
   * The description of the knowledge base.
   * 
   * @example
   * Enterprise knowledge base
   */
  description?: string;
  /**
   * @remarks
   * The knowledge base ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 79c0alxxxx
   */
  id?: string;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * @example
   * Enterprise help documentation library
   */
  name?: string;
  /**
   * @remarks
   * The number of RCUs for the Ultimate Edition knowledge base. This parameter is required only when PipelineCommercialType is set to enterprise.
   * 
   * Valid values: 1 to 200.
   * 
   * @example
   * 3
   */
  pipelineCommercialCu?: number;
  /**
   * @remarks
   * The edition of the knowledge base. Valid values:
   * 
   * - standard: Standard Edition
   * 
   * - enterprise: Ultimate Edition
   * 
   * @example
   * standard
   */
  pipelineCommercialType?: string;
  /**
   * @remarks
   * The minimum reranking score. Valid values: 0 to 1.
   * 
   * @example
   * 0.01
   */
  rerankMinScore?: string;
  /**
   * @remarks
   * The top K value for keyword search. This parameter specifies the number of text chunks retrieved from the knowledge base that are an exact match for the keywords in the input text. This helps you filter out irrelevant text chunks and provide more accurate results. Valid values: 0 to 100.
   * The sum of `DenseSimilarityTopK` and `SparseSimilarityTopK` must be less than or equal to 200.
   * 
   * Default value: 100.
   * 
   * @example
   * 100
   */
  sparseSimilarityTopK?: number;
  static names(): { [key: string]: string } {
    return {
      denseSimilarityTopK: 'DenseSimilarityTopK',
      description: 'Description',
      id: 'Id',
      name: 'Name',
      pipelineCommercialCu: 'PipelineCommercialCu',
      pipelineCommercialType: 'PipelineCommercialType',
      rerankMinScore: 'RerankMinScore',
      sparseSimilarityTopK: 'SparseSimilarityTopK',
    };
  }

  static types(): { [key: string]: any } {
    return {
      denseSimilarityTopK: 'number',
      description: 'string',
      id: 'string',
      name: 'string',
      pipelineCommercialCu: 'number',
      pipelineCommercialType: 'string',
      rerankMinScore: 'string',
      sparseSimilarityTopK: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

