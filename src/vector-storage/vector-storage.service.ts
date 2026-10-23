import { Injectable } from '@nestjs/common';
import { Document } from 'langchain';
import { QdrantVectorStore } from '@langchain/qdrant';
import { ConfigService } from '@nestjs/config';
import { DocumentInterface } from '@langchain/core/documents';
import { FilterService } from './filter.service';
import { SearchFilter } from './filters/search-filter';

@Injectable()
export class VectorStorageService {
  private readonly topKValue: number;

  constructor(
    private readonly vectorStore: QdrantVectorStore,
    private readonly configService: ConfigService,
    private readonly filterService: FilterService,
  ) {
    this.topKValue = Number(this.configService.getOrThrow('TOP_K_VALUE'));
  }

  async saveToDb(chunks: Document[]): Promise<void> {
    await this.vectorStore.addDocuments(chunks);
  }

  async getRelevantChunks(
    request: string,
    insuranceType: string,
  ): Promise<string[]> {
    const filter: SearchFilter =
      this.filterService.createSearchFilter(insuranceType);

    const result: DocumentInterface[] =
      await this.vectorStore.similaritySearch(request, this.topKValue, filter);
    return this.mapDocumentsToTexts(result);
  }

  private mapDocumentsToTexts(documents: DocumentInterface[]): string[] {
    return documents.map((d: DocumentInterface): string => d.pageContent);
  }
}
