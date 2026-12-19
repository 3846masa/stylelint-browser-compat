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
        features: ['properties.border-image'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image: stretch;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.border-image.stretch',
        '"stretch" value specified as border-image',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image',
      ),
    },
  ],
});
