/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.align-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          align-items: self-start;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.align-items.self-start',
        '"self-start" value specified as align-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items',
      ),
    },
  ],
});
