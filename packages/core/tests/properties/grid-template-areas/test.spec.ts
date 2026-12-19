/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-areas: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.grid-template-areas',
        '"grid-template-areas" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-template-areas: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.grid-template-areas.none',
        '"none" value specified as grid-template-areas',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas',
      ),
    },
  ],
});
