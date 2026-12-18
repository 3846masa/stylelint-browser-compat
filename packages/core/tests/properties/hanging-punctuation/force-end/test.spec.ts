import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.hanging-punctuation'] }, browserslist: 'safari 16.3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          hanging-punctuation: force-end(1px);
        }
      `,
      column: 24,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.hanging-punctuation.force-end',
        '"force-end()" function specified as hanging-punctuation',
        'Safari 16.3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation',
      ),
    },
  ],
});
