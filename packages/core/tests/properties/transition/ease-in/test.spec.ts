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
        features: ['properties.transition'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition: ease-in;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.transition.ease-in',
        '"ease-in" value specified as transition',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition',
      ),
    },
  ],
});
