import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.baseline-source'] }, browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          baseline-source: first(1px);
        }
      `,
      column: 20,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.baseline-source.first',
        '"first()" function specified as baseline-source',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-source',
      ),
    },
  ],
});
