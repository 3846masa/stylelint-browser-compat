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
        features: ['properties.border-image-source'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-source: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-image-source.none',
        '"none" value specified as border-image-source',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-source',
      ),
    },
  ],
});
